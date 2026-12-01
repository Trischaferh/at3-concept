<?xml version="1.0"?>

<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:m="https://studioone.example/music">

    <xsl:template match="m:music">
        <xsl:for-each select="m:mp3">
            <div class="music-card">

                <div class="music-image">
                    <img src="images/{m:thumbnail}" alt="{m:song}" />
                </div>

                <div class="music-info">

                    <div class="info-header">
                        <h3>
                            <xsl:value-of select="m:song"/>
                            |
                            <xsl:value-of select="m:artist"/>
                        </h3>
                    </div>

                    <div class="info-columns">

                        <div class="info-left">
                            <p>
                                <strong>Year: </strong>
                                <xsl:value-of select="m:year"/>
                            </p>

                            <p>
                                <strong>Country: </strong>
                                <xsl:value-of select="m:country"/>
                            </p>

                            <p>
                                <strong>Company: </strong>
                                <xsl:value-of select="m:company"/>
                            </p>
                        </div>

                        <div class="info-right">
                            <p>
                                <strong>Media: </strong>
                                <xsl:value-of select="m:media"/>
                            </p>

                            <xsl:choose>

                                <xsl:when test="m:price &gt; 10">
                                    <p>
                                        <span class="price-high">
                                            $<xsl:value-of select="m:price"/>
                                        </span>
                                    </p>
                                </xsl:when>

                                <xsl:when test="m:price &gt; 9">
                                    <p>
                                        <span class="price-hot">
                                            $<xsl:value-of select="m:price"/>
                                            Hot Deal!
                                        </span>
                                    </p>
                                </xsl:when>

                                <xsl:otherwise>
                                    <p>
                                        <span class="price-special">
                                            $<xsl:value-of select="m:price"/>
                                            Special Offer!
                                        </span>
                                    </p>
                                </xsl:otherwise>

                            </xsl:choose>
                        </div>

                    </div>

                    <div class="information">
                        <p>
                            <xsl:value-of select="m:information"/>
                        </p>
                    </div>

                </div>

            </div>
        </xsl:for-each>
    </xsl:template>

</xsl:stylesheet>