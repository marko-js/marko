// tags/mid.marko
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__dynamicTag($scope, $params2[0].body);
const $wrap_content = _content$1("b0", "<!><!><!>", "b%", 0, $wrap_content__$params);

// template.marko
const $mid_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = "v:" + $scope._.d;
}));
