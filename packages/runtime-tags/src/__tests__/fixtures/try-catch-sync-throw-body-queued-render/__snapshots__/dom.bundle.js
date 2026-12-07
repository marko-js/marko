// template.marko
function boom() {
	throw new Error("nope");
}
function rendered(value) {
	document.body.dataset.bodyRendered = "1";
	return value;
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a1", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__show = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, rendered($scope._._.c)), ($scope) => $scope._._, "a0");
const $try_content__setup = ($scope) => {
	$try_content__show($scope);
	_text($scope.b, boom());
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<span> </span> ", "D l ", $try_content__setup, 0, $catch_content));
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let(2, ($scope) => {
	$if($scope, $scope.c ? 0 : 1);
	$show__closure($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
