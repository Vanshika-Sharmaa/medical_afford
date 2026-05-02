

# Approach

We assign priority to notifications based on:

* Importance (type)
* Recency (latest first)

* Event → 3
* Result → 2
* Placement → 1

Priority = (weight × 0.7) + (recency × 0.3)

1. Create notification data
2. Calculate priority
3. Sort in descending order
4. Select top 10

Use Min Heap (size 10) for better performance.

System efficiently returns top important notifications.
