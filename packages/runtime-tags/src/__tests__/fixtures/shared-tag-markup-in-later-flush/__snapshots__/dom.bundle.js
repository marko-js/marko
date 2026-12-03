// tags/toasts.marko
const $template = "<!><!>";
const $for_content__$params = ($scope, text) => _text($scope.a, text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", 0, $for_content__$params);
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
const $if_content2__toast = _var_resume("a3", /*@__PURE__*/ _const(3));
const $if_content2__setup__script = _script("a4", ($scope) => _on($scope.c, "click", function() {
	$scope.d("b");
}));
const $if_content2__setup = ($scope) => {
	$setup($scope.a);
	_var($scope, 0, $if_content2__toast);
	$if_content2__setup__script($scope);
};
const $await_content__toast = _var_resume("a0", /*@__PURE__*/ _const(3));
const $await_content__setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$scope.d("a");
}));
const $await_content__setup = ($scope) => {
	$setup($scope.a);
	_var($scope, 0, $await_content__toast);
	$await_content__setup__script($scope);
};
const $placeholder_content = _content("a2", "loading...");
const $await_content = /*@__PURE__*/ _await_content(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=a>a</button>`)($template), /*@__PURE__*/ ((_w0) => `b0${_w0}& b`)("c"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter(0, 1));
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content));
const $show = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $if2 = /*@__PURE__*/ _if(1, /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=b>b</button>`)($template), /*@__PURE__*/ ((_w0) => `b0${_w0}& b`)("c"), $if_content2__setup);
const $other = /*@__PURE__*/ _let(5, ($scope) => $if2($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a5", ($scope) => {
	_on($scope.c, "click", function() {
		$show($scope, !$scope.e);
	});
	_on($scope.d, "click", function() {
		$other($scope, true);
	});
});
