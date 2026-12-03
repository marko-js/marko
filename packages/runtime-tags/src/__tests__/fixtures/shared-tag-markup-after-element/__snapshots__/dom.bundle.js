// tags/toasts.marko
const $template = "<!><!>";
const $for_content__$params$1 = ($scope, text) => _text($scope.a, text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", 0, $for_content__$params$1);
const $shared_content__list = /*@__PURE__*/ _let(1, ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.b]);
});
const $shared_content__setup = ($scope) => $shared_content__list($scope, []);
const $shared = /*@__PURE__*/ _shared(0, "b1", ($_) => $toast, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast = _shared_var_resume("b2", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $setup = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.b, text]);
};
_resumed.b0 = $_return;

// template.marko
const $for_content__toast_getter = /*@__PURE__*/ _hoist(6);
const $for_content__row = /*@__PURE__*/ _const(5, ($scope) => {
	_attr_class($scope.a, `row-${$scope.f}`);
	_text($scope.b, $scope.f);
});
const $for_content__setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$for_content__toast_getter($scope)(`row ${$scope.f}`);
}));
const $for_content__setup = ($scope) => {
	$setup($scope.c);
	_var($scope, 2, $for_content__toast);
	$for_content__setup__script($scope);
};
const $for_content__toast = _var_resume("a2", /*@__PURE__*/ _const(6));
const $for_content__$params = $for_content__row;
const $if_content__toast_getter = /*@__PURE__*/ _hoist(3);
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$if_content__toast_getter($scope)("a");
}));
const $if_content__setup = ($scope) => {
	$setup($scope.b);
	_var($scope, 1, $if_content__toast);
	$if_content__setup__script($scope);
};
const $if_content__toast = _var_resume("a0", /*@__PURE__*/ _const(3));
const $placeholder_content = _content("a6", "loading...");
const $await_content__if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<button class=a>a</button>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => ` b0${_w0}&b`)("c"), $if_content__setup);
const $await_content__show = /*@__PURE__*/ _closure_get(5, ($scope) => $await_content__if($scope, $scope._._.d ? 0 : 1), ($scope) => $scope._._, "a4");
const $await_content__for = /*@__PURE__*/ _for_of_unkeyed(1, /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => ` D l0${_w0}&b`)("c"), $for_content__setup, $for_content__$params);
const $await_content__rows = /*@__PURE__*/ _closure_get(6, ($scope) => $await_content__for($scope, [$scope._._.e]), ($scope) => $scope._._, "a5");
const $show = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($await_content__show));
const $rows = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($await_content__rows));
const $setup__script = _script("a7", ($scope) => {
	_on($scope.b, "click", function() {
		$show($scope, !$scope.d);
	});
	_on($scope.c, "click", function() {
		$rows($scope, $scope.e.slice(1));
	});
});
