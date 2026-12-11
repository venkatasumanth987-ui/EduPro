import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

def recommend_courses(
    user_id,
    transactions,
    learners,
    catalog,
    top_n=5,
    category="All",
    level="All"
):
    catalog = catalog.copy().set_index("CourseID").sort_index()

    interaction_matrix = pd.crosstab(
        transactions["UserID"],
        transactions["CourseID"]
    )

    interaction_matrix = interaction_matrix.reindex(
        columns=catalog.index,
        fill_value=0
    )

    interaction_matrix = (interaction_matrix > 0).astype(float)

    content_features = pd.get_dummies(
        catalog[["CourseCategory", "CourseLevel", "CourseType"]],
        dtype=float
    )

    results = catalog.copy()
    ratings = (catalog["CourseRating"] / 5).clip(0, 1)
    popularity = interaction_matrix.mean(axis=0)

    if user_id not in interaction_matrix.index:
        results["Score"] = 0.60 * popularity + 0.40 * ratings
        results["Reason"] = "Popularity and course rating"
    else:
        user_vector = interaction_matrix.loc[user_id]
        enrolled_courses = user_vector[user_vector > 0].index.tolist()

        preference_vector = content_features.loc[enrolled_courses].mean(axis=0)

        content_scores = cosine_similarity(
            preference_vector.to_numpy().reshape(1, -1),
            content_features.to_numpy()
        )[0]

        user_similarities = cosine_similarity(
            user_vector.to_numpy().reshape(1, -1),
            interaction_matrix.to_numpy()
        )[0]

        similarity_series = pd.Series(
            user_similarities,
            index=interaction_matrix.index
        ).drop(user_id)

        similar_users = similarity_series[similarity_series > 0].nlargest(30)

        if len(similar_users) > 0:
            collaborative_scores = (
                interaction_matrix.loc[similar_users.index]
                .mul(similar_users, axis=0)
                .sum(axis=0) / similar_users.sum()
            )
        else:
            collaborative_scores = popularity

        cluster_map = learners.set_index("UserID")["Cluster"]
        cluster_popularity = interaction_matrix.groupby(cluster_map).mean()
        user_cluster = cluster_map.loc[user_id]
        cluster_scores = cluster_popularity.loc[user_cluster]

        signals = pd.DataFrame({
            "Content similarity": 0.35 * content_scores,
            "Similar learners": 0.30 * collaborative_scores,
            "Segment popularity": 0.20 * cluster_scores,
            "Course rating": 0.15 * ratings
        }, index=catalog.index)

        results["Score"] = signals.sum(axis=1)
        results["Reason"] = signals.idxmax(axis=1)

        results = results.drop(index=enrolled_courses, errors="ignore")

    if category != "All":
        results = results[results["CourseCategory"] == category]

    if level != "All":
        results = results[results["CourseLevel"] == level]

    results = (
        results.sort_values("Score", ascending=False, kind="stable")
        .head(top_n)
        .reset_index()
    )

    return results[
        [
            "CourseID",
            "CourseName",
            "CourseCategory",
            "CourseLevel",
            "CoursePrice",
            "CourseRating",
            "Score",
            "Reason"
        ]
    ]