// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks$1 = "D b%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $c = _let("c/5", ($scope) => $dynamicTag($scope, $scope.c));
const $input_content = $c;
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$c($scope, undefined);
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $for_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#4", ($scope) => _text($scope["#text/0"], $scope.$global.brand), "brand");
const $for_content__setup = ($scope) => {
	_text($scope["#text/1"], $scope["#LoopKey"]);
	$for_content__setup__$global_brand($scope);
};
const $card_content__for = /*@__PURE__*/ _for_until_unkeyed("#text/1", "<p><!> <!></p>", "D%c%", $for_content__setup);
const $card_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_n#1", "input_n/4", ($scope) => $card_content__for($scope, [$scope._.input_n]), 0, "__tests__/template.marko/subscribers/input_n#3", 0);
const $card_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", ($scope) => _text($scope["#text/0"], $scope.$global.brand), "brand");
const $card_content__setup = ($scope) => {
	$card_content__input_n($scope);
	$card_content__setup__$global_brand($scope);
};
const $card_content = _content_resume("__tests__/template.marko/content#0", "<h1> </h1><!><!>", "D l%", $card_content__setup);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $card_content($scope));
}
const $input = ($scope, input) => $input_n($scope, input.n);
const $input_n__closure = /*@__PURE__*/ _closure($card_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
