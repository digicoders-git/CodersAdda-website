'use client';

import React, { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, BookOpen, Briefcase, CheckCircle, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const SubscriptionPlansSection = ({ subscriptions = [] }) => {
  const { colors } = useTheme();
  if (!subscriptions || subscriptions.length === 0) return null;

  return (
    <section
      className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-6">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
          style={{
            backgroundColor: colors.bgAccent,
            border: `1px solid ${colors.primary}20`,
          }}
        >
          <Sparkles size={13} style={{ color: colors.accentOrange }} />
          <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
            MEMBERSHIP &amp; PRICING
          </span>
        </div>
        <h2
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2]"
          style={{ color: colors.textPrimary }}
        >
          Flexible <span style={{ color: colors.primary }}>Subscription Plans</span>
        </h2>
        <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
          Choose a subscription plan that fits your career goals and unlock unlimited access to tech
          learning
        </p>
      </ScrollReveal>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          subscriptions.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } gap-4 sm:gap-5 items-stretch`}
      >
        {subscriptions.map((plan, idx) => {
          const includedCourses = Array.isArray(plan.includedCourses) ? plan.includedCourses : [];
          const includedEbooks = Array.isArray(plan.includedEbooks) ? plan.includedEbooks : [];
          const benefits = Array.isArray(plan.planBenefits)
            ? plan.planBenefits.filter((b) => typeof b === 'string' && b.trim() !== '')
            : [];
          const isFreePlan = plan.planPricingType === 'free' || Number(plan.price) === 0;
          const isPopularPlan =
            includedCourses.length > 1 || (idx === 1 && subscriptions.length >= 3);

          return (
            <ScrollReveal
              key={plan._id || idx}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 4) * 80}
              className="h-full"
            >
              <div
                className="p-5 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between relative h-full overflow-hidden"
                style={{
                  backgroundColor: colors.white,
                  border: isPopularPlan
                    ? `1.5px solid ${colors.primary}`
                    : `1px solid ${colors.border}`,
                  boxShadow: isPopularPlan
                    ? '0 10px 30px rgba(0, 75, 254, 0.10)'
                    : '0 6px 22px rgba(0, 17, 63, 0.06)',
                }}
              >
              {/* Top Accent Strip */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  backgroundColor: isPopularPlan ? colors.primary : colors.secondary,
                }}
              />

              <div>
                <div className="flex justify-between items-center gap-2 mb-3 pt-1">
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                    style={{ backgroundColor: colors.primaryLight, color: colors.primary }}
                  >
                    {plan.duration || '1 Month'}
                  </span>
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                    style={{
                      backgroundColor: isPopularPlan
                        ? `${colors.primary}15`
                        : `${colors.accentGreen}15`,
                      color: isPopularPlan ? colors.primary : colors.accentGreen,
                    }}
                  >
                    {isPopularPlan ? 'Popular' : isFreePlan ? 'Free Plan' : 'Premium'}
                  </span>
                </div>

                <h3
                  className="text-lg font-bold mb-1.5 capitalize line-clamp-1"
                  style={{ color: colors.textPrimary }}
                  title={plan.planType}
                >
                  {plan.planType}
                </h3>

                <div className="mb-4 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold" style={{ color: colors.textPrimary }}>
                    {isFreePlan ? '₹0' : `₹${plan.price}`}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: colors.textSecondary }}>
                    / {plan.duration}
                  </span>
                </div>

                <div
                  className="space-y-2.5 mb-5 pt-3.5 border-t"
                  style={{ borderColor: colors.divider }}
                >
                  {includedCourses.length > 0 && (
                    <div className="space-y-1.5">
                      <div
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide"
                        style={{ color: colors.primary }}
                      >
                        <BookOpen size={14} className="shrink-0" />
                        <span>
                          {includedCourses.length}{' '}
                          {includedCourses.length === 1 ? 'Course Included' : 'Courses Included'}
                        </span>
                      </div>
                      {includedCourses.slice(0, 3).map((course, cIdx) => (
                        <div
                          key={course._id || cIdx}
                          className="flex items-center gap-2 text-xs sm:text-sm pl-0.5"
                        >
                          <CheckCircle
                            size={15}
                            style={{ color: colors.primary }}
                            className="shrink-0"
                          />
                          <span
                            className="truncate font-medium"
                            style={{ color: colors.textPrimary }}
                            title={course.title}
                          >
                            {course.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {Number(plan.freeJobs) > 0 && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <Briefcase
                        size={15}
                        style={{ color: colors.accentGreen }}
                        className="shrink-0"
                      />
                      <span className="font-medium" style={{ color: colors.textPrimary }}>
                        {plan.freeJobs} Free Job {Number(plan.freeJobs) === 1 ? 'Unlock' : 'Unlocks'}
                      </span>
                    </div>
                  )}

                  {includedEbooks.length > 0 && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <CheckCircle
                        size={15}
                        style={{ color: colors.accentGreen }}
                        className="shrink-0"
                      />
                      <span className="font-medium" style={{ color: colors.textPrimary }}>
                        {includedEbooks.length} Free{' '}
                        {includedEbooks.length === 1 ? 'E-Book' : 'E-Books'}
                      </span>
                    </div>
                  )}

                  {benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-xs sm:text-sm">
                      <CheckCircle
                        size={15}
                        style={{ color: colors.accentGreen }}
                        className="shrink-0"
                      />
                      <span style={{ color: colors.textSecondary }}>{benefit}</span>
                    </div>
                  ))}

                  {includedCourses.length === 0 &&
                    Number(plan.freeJobs) <= 0 &&
                    includedEbooks.length === 0 &&
                    benefits.length === 0 && (
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <CheckCircle
                          size={15}
                          style={{ color: colors.accentGreen }}
                          className="shrink-0"
                        />
                        <span style={{ color: colors.textSecondary }}>
                          Full Mobile App Learning Access
                        </span>
                      </div>
                    )}
                </div>
              </div>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-md font-semibold tracking-wide text-xs transition-all text-center flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90"
                style={{
                  backgroundColor: isPopularPlan ? colors.primary : colors.secondary,
                  color: colors.white,
                }}
              >
                <span>Get Started On App</span>
                <ArrowRight size={14} />
              </a>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};

export default memo(SubscriptionPlansSection);
