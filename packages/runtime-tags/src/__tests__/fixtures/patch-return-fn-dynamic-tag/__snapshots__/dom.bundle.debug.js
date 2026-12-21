// tags/first.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_title$2 = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, $_return$1($scope)));
const $input$2 = ($scope, input) => $input_title$2($scope, input.title);
const $_return$1 = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/first.marko/fn/$_return#0 input_title")] = $_return$1;
var first_default = /*@__PURE__*/ _template("__tests__/tags/first.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/second.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, $_return($scope)));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "w:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/second.marko/fn/$_return#0 input_title")] = $_return;
var second_default = /*@__PURE__*/ _template("__tests__/tags/second.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = "<output id=out></output><!><button class=call>call</button>";
const $walks = "b1b b";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $fn);
const $fn = _var_resume("__tests__/template.marko/var/fn#0", /*@__PURE__*/ _const("fn"));
const $input_which__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_which+input_title#2", 7, ($scope) => $dynamicTag($scope, $scope.input_which ? first_default : second_default, ($_) => ({ title: $scope.input_title })));
const $input_which = /*@__PURE__*/ _const("input_which", $input_which__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_which__OR__input_title);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.fn();
}));
const $setup = $setup__script;
const $input = ($scope, input) => {
	$input_which($scope, input.which);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
