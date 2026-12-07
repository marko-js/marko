// template.marko
const Child = /*@__PURE__*/ _load_template("a", ($_) => import("./child.mjs").then((mod) => mod.default));
const $placeholder_content = _content("b1", "<em>loading</em>");
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $try_content__show = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__dynamicTag($scope, $scope._.c ? Child : null), 0, "b0");
const $show = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__show));
const $setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.c);
}));

// child.marko
const $template = "<span class=child>child</span>";
const $walks = "b";
var child_default = /*@__PURE__*/ _template("a", $template, "b");
