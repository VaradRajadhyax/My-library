import pandas as pd
import matplotlib.pyplot as plt

wine = pd.read_csv("winequality-red.csv", sep=";")
by_quality = wine.groupby("quality")["alcohol"].agg(["count", "mean"]).round(2)
by_quality["mean"].plot.bar(xlabel="quality", ylabel="mean alcohol, %", rot=0)
plt.show()
by_quality
