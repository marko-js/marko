// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__m = /*@__PURE__*/ _fill("__tests__/tags/show-await.marko/fill/m#7", /*@__PURE__*/ _fill_let("m/4", ($scope) => _text($scope["#text/1"], $scope.m)));
const $if_content__x = /*@__PURE__*/ _register("__tests__/tags/show-await.marko/setup/x#8", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_text($scope["#text/2"], $scope._.x + "!");
	$if_content__m($scope, $scope._.x);
}));
const $if_content__setup__script = _script("__tests__/tags/show-await.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__m($scope, $scope.m + "!");
}));
const $if_content__setup$1 = ($scope) => {
	$if_content__x._($scope);
	$if_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/tags/show-await.marko/content#2", "wait");
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<button class=m> </button><u> </u>", " D lD ", $if_content__setup$1);
const $await_content__input_flag = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_flag#1", "input_flag/6", ($scope) => $await_content__if($scope, $scope._._.input_flag ? 0 : 1), ($scope) => $scope._._);
const $await_content__setup = $await_content__input_flag;
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/1"], $scope.x);
	$if_content__x($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><p> </p>", "b%bD ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_promise#0", "input_promise/5", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<em>ready</em><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_flag$1($scope, input.flag);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise$1 = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_flag__closure = /*@__PURE__*/ _closure($await_content__input_flag);
const $input_flag$1 = /*@__PURE__*/ _const("input_flag", $input_flag__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $if_content__input_flag = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_flag#5", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_flag$1($scope["#childScope/0"], $scope._.input_flag)));
const $if_content__setup = ($scope) => {
	$if_content__input_flag._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _register("__tests__/template.marko/setup/p#6", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p)));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/8"));
const $resolve = /*@__PURE__*/ _fill("__tests__/template.marko/fill/resolve#3", /*@__PURE__*/ _fill_let("resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled" + $count($scope, +$scope.count + 1));
	});
});
function $setup($scope) {
	$count($scope, 0);
	$resolve($scope);
	$setup__script($scope);
}
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#2", /*@__PURE__*/ _fill_let("p/9", $if_content__p));
const $input_promise = $p;
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_flag($scope, input.flag);
};
const $input_flag = /*@__PURE__*/ _const("input_flag", $if_content__input_flag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
