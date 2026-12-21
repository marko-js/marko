// template.marko
const $template = "<button>open</button><!><p> </p>";
const $walks = " b%bD l";
const $if_content__input_plain = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_plain#5", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_plain)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _attr_input_value_script($scope, "#input/1"));
const $if_content__setup = ($scope) => {
	$if_content__input_plain._($scope);
	$if_content__text._($scope);
	$if_content__setup__script($scope);
};
const $if_content__text = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _attr_input_value($scope, "#input/1", $scope._.text, $valueChange($scope)));
const $if = /*@__PURE__*/ _if("#text/1", "<form method=POST action=/save><input name=plain><input name=text><button>save</button></form>", "D b ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/7", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, true);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $text = /*@__PURE__*/ _fill("__tests__/template.marko/fill/text#4", /*@__PURE__*/ _fill_let("text/8", ($scope) => {
	_text($scope["#text/2"], $scope.text);
	$if_content__text($scope);
}));
const $input_text = $text;
const $input = ($scope, input) => {
	$input_text($scope, input.text);
	$input_plain($scope, input.plain);
};
const $input_plain = /*@__PURE__*/ _const("input_plain", $if_content__input_plain);
const $valueChange = ($scope) => (_new_text) => $text($scope._, _new_text);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
