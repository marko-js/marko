// tags/panel.marko
const $template$1 = "<div class=panel></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content), "__tests__/tags/panel.marko_1_input_content#0:4/setup");
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#div/0", "<!><!><!>", "b%", $if_content__setup);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_content($scope, input.content);
};
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $panel_content__p_text = /*@__PURE__*/ _closure_get("p_text/7", ($scope) => _text($scope["#text/0"], $scope._.p_text), "__tests__/template.marko_2_p_text#1:3/subscribe", 0, "__tests__/template.marko_1_p_text#3/subscribers", 0);
const $panel_content__setup = $panel_content__p_text;
const $panel_content = _content_resume("__tests__/template.marko_2*content", "<p> </p>", "D ", $panel_content__setup);
const $for_content__open = /*@__PURE__*/ _for_closure("#text/1", ($scope) => $input_open($scope["#childScope/0"], $scope._.open), "__tests__/template.marko_1_open#0:5/setup", 6);
const $for_content__setup = ($scope) => {
	$for_content__open._($scope);
	$input_content($scope["#childScope/0"], $panel_content($scope));
};
const $for_content__$params = ($scope, p) => $for_content__p_text($scope, p?.text);
const $for_content__p_text__closure = /*@__PURE__*/ _closure($panel_content__p_text);
const $for_content__p_text = /*@__PURE__*/ _const("p_text", $for_content__p_text__closure);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#5/fill", "open/5", $for_content__open);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $for_content__setup, $for_content__$params);
const $input_panels = ($scope, input_panels) => $for($scope, [input_panels, "id"]);
const $input = ($scope, input) => $input_panels($scope, input.panels);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
