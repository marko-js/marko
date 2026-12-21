// tags/field.marko
const $template$2 = "<input>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input_label__script = _script_patch(_filled_id("__tests__/tags/field.marko/effect/input_label#0 input_label"), ($scope) => console.log("mounted, in the page:", _debug_el_read($scope["#input/0"]).isConnected, $scope.input_label));
const $input_label$2 = /*@__PURE__*/ _const("input_label", ($scope) => {
	_attr($scope["#input/0"], "aria-label", $scope.input_label);
	$input_label__script($scope);
});
const $input$2 = ($scope, input) => $input_label$2($scope, input.label);
var field_default = /*@__PURE__*/ _template("__tests__/tags/field.marko", $template$2, " b", 0, $input$2);

// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_label__OR__x = /*@__PURE__*/ _or_setup("__tests__/tags/show-await.marko/setup/input_label+x#2", 4, ($scope) => _text($scope["#text/1"], $scope.x + " " + $scope._.input_label));
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#0", "input_label/5", ($scope) => {
	$input_label$2($scope["#childScope/0"], $scope._.input_label);
	$await_content__input_label__OR__x($scope);
});
const $await_content__setup = $await_content__input_label;
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__input_label__OR__x);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$2), /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b"), $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>wait</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#4", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__value._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__value = /*@__PURE__*/ _register("__tests__/template.marko/setup/value#5", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.value)));
const $value = /*@__PURE__*/ _fill("__tests__/template.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/8", $if_content__value));
const $input_promise = $value;
const $settle = /*@__PURE__*/ _fill("__tests__/template.marko/fill/settle#2", /*@__PURE__*/ _fill_let("settle/9"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		const source = new Promise((resolve) => {
			$settle($scope, resolve);
		});
		$value($scope, { then(resolve, reject) {
			source.then(resolve, reject);
		} });
	});
	_on($scope["#button/1"], "click", function() {
		$scope.settle(42);
	});
});
function $setup($scope) {
	$settle($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
