// child.marko
const $template = "<span class=child>child <!></span>";
const $walks = "Db%l";
const $setup = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, 0, $input);

// other.marko
const $template$1 = "<span class=other>other <!></span>";
const $walks$1 = "Db%l";
const $setup$1 = ($_) => {};
const $input_label$1 = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var other_default = /*@__PURE__*/ _template("__tests__/other.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = ($_) => {};
const Child = /*@__PURE__*/ _load_template("__tests__/child.marko", ($_) => import("./child.mjs").then((mod) => mod.default));
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_label__OR__alt = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+alt#4", 3, ($scope) => $if_content__dynamicTag($scope, $scope.alt ? Child : other_default, ($_) => ({ label: $scope._.input_label })));
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#main/0", 0, $if_content__input_label__OR__alt));
const $if_content__alt = /*@__PURE__*/ _fill("__tests__/template.marko/fill/alt#2", /*@__PURE__*/ _fill_let("alt/2", $if_content__input_label__OR__alt));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__alt($scope, !$scope.alt);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__alt($scope, false);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#main/0", "<button>toggle</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
