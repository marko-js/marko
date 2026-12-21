// tags/thrower.marko
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope.a, boom("body"));
const $if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));

// template.marko
function log(message) {
	console.log(`render ${message}`);
	return message;
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a2", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__outerOn = /*@__PURE__*/ _closure_get_setup("a1", 3, ($scope) => _text($scope.b, log(`in body ${$scope._.c}`)));
const $if_content__outerOn = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__outerOn)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__outerOn($scope, !$scope.c);
}));
