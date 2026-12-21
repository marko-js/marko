// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__m = _let("m/6", ($scope) => _text($scope["#text/1"], $scope.m));
const $await_content__input_c = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_c#0", "input_c/6", ($scope) => {
	_text($scope["#text/2"], $scope._.input_c);
	$await_content__m($scope, $scope._.input_c);
});
const $await_content__setup = ($scope) => {
	$await_content__input_c($scope);
	$await_content__input_label($scope);
};
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#1", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._.input_label));
const $await_content__$params = ($scope, x) => _text($scope["#text/3"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>|<!>|<!>|<!></p>", "D%c%c%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_c($scope, input.c);
	$input_label$1($scope, input.label);
};
const $input_c__closure = /*@__PURE__*/ _closure($await_content__input_c);
const $input_c = /*@__PURE__*/ _const("input_c", $input_c__closure);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=bump> </button><!><!>";
const $walks = " b b D l%c";
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#5", /*@__PURE__*/ _if_closure("#text/4", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__p._($scope);
	$if_content__c._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _register("__tests__/template.marko/setup/p#6", /*@__PURE__*/ _if_closure("#text/4", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p)));
const $if_content__c = /*@__PURE__*/ _register("__tests__/template.marko/setup/c#7", /*@__PURE__*/ _if_closure("#text/4", 0, ($scope) => $input_c($scope["#childScope/0"], $scope._.c)));
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/10", $if_content__p));
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill("__tests__/template.marko/fill/resolve#2", /*@__PURE__*/ _fill_let("resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve)));
const $c = /*@__PURE__*/ _fill("__tests__/template.marko/fill/c#3", /*@__PURE__*/ _fill_let("c/12", ($scope) => {
	_text($scope["#text/3"], $scope.c);
	$if_content__c($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
	_on($scope["#button/2"], "click", function() {
		$c($scope, $scope.c + "+");
	});
});
function $setup($scope) {
	$resolve($scope);
	$c($scope, "c0");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/4", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
