// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>wait</button><button class=replace>replace</button><button class=settle>settle</button><!><!>";
const $walks = " b b b%c";
const $if_content__value = /*@__PURE__*/ _register("__tests__/template.marko/setup/value#4", /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.value)));
const $if_content__setup = ($scope) => {
	$if_content__value._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $value = /*@__PURE__*/ _fill("__tests__/template.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/8", $if_content__value));
const $input_promise = $value;
const $settle = /*@__PURE__*/ _fill("__tests__/template.marko/fill/settle#2", /*@__PURE__*/ _fill_let("settle/9"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$value($scope, new Promise((resolve) => {
			$settle($scope, resolve);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$value($scope, 111);
	});
	_on($scope["#button/2"], "click", function() {
		$scope.settle(42);
	});
});
function $setup($scope) {
	$settle($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/3", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
