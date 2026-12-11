// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_label), "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe");
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_on($scope);
};
const $await_content__input_on = /*@__PURE__*/ _closure_get("input_on/7", ($scope) => _attr_input_checked_default($scope, "#input/1", $scope._.input_on), "__tests__/tags/show-await.marko_1_input_on#0:5/subscribe");
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<input class=v><input type=checkbox class=c><p> </p>", " b bD ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
	$input_on$1($scope, input.on);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_on__closure = /*@__PURE__*/ _closure($await_content__input_on);
const $input_on$1 = /*@__PURE__*/ _const("input_on", $input_on__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:7/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_on._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__input_on = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_on$1($scope["#childScope/0"], $scope._.input_on), "__tests__/template.marko_1_input_on#0:8/setup");
const $if_content__p = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:9/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $if_content__p);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_on($scope, input.on);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $input_on = /*@__PURE__*/ _const("input_on", $if_content__input_on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
