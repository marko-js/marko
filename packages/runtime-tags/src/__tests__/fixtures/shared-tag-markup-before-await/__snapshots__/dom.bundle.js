// tags/toasts.marko
const $template = "<!><!>";
const $for_content__$params = ($scope, text) => _text($scope.a, text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", 0, $for_content__$params);
const $shared_content__list = /*@__PURE__*/ _let(1, ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.b]);
});
const $shared_content__setup = ($scope) => $shared_content__list($scope, []);
const $shared = /*@__PURE__*/ _shared(0, "b1", ($_) => $toast$1, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast$1 = _shared_var_resume("b1", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $setup = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.b, text]);
};
_resumed.b0 = $_return;

// template.marko
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $if_content__toast = _var_resume("a0", /*@__PURE__*/ _const(4));
const $await_content = /*@__PURE__*/ _await_content(3, "<span> </span>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise(3, $await_content__$params);
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$scope.e("a");
}));
const $if_content__setup = ($scope) => {
	$setup($scope.a);
	$await_content($scope);
	_var($scope, 0, $if_content__toast);
	$if_content__await_promise($scope, resolveAfter("late", 1));
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=a>a</button><!><!>`)($template), /*@__PURE__*/ ((_w0) => `b0${_w0}& b%c`)("c"), $if_content__setup);
const $show = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a3", ($scope) => {
	_on($scope.d, "click", function() {
		$scope.g("b");
	});
	_on($scope.e, "click", function() {
		$show($scope, !$scope.f);
	});
});
const $toast = _var_resume("a2", /*@__PURE__*/ _const(6));
