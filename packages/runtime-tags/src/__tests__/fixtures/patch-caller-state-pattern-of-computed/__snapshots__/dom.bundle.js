// tags/pick.marko
const Lazy = /*@__PURE__*/ _load_template("b", ($_) => import("./lazy.mjs").then((mod) => mod.default));
const $tag_content__label = /*@__PURE__*/ _closure_get_setup("c1", 9, ($scope) => _text($scope.a, $scope._.i.toUpperCase()), 0, "c2", 0);
const $tag_content = /*@__PURE__*/ _content$1("c0", " ", " ", $tag_content__label);
_content_closures_resume($tag_content);
const $pattern2 = ($scope, $pattern) => {
	$dynamicTag($scope, $pattern.tag);
	$label($scope, $pattern.label);
};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $tag_content);
const $label = /*@__PURE__*/ _const(8, /* @__PURE__ */ _closure($tag_content__label));
const $input_n = ($scope, input_n) => $pattern2($scope, {
	tag: input_n % 2 ? "b" : Lazy,
	label: "n" + input_n
});

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_n($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, $scope.g + 2);
}));

// tags/lazy.marko
const $template = "<i>lazy</i>";
const $walks = "b";
var lazy_default = /*@__PURE__*/ _template("b", $template, "b");
