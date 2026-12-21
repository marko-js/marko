// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/make.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__held = _fill_resume("__tests__/tags/make.marko/fill/held#3", /*@__PURE__*/ _fill_let("held/3"));
const $for_content__setup__script = _script("__tests__/tags/make.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.held();
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__$params = ($scope, f) => $for_content__held($scope, f);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $for($scope, [[$go($scope)]]));
const $input = ($scope, input) => $input_title($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$go#0 input_title")] = $go;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", $template, "b%c", 0, $input);
