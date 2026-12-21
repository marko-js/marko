// template.marko
const $template = "<ul></ul>";
const $walks = " b";
const $setup = ($_) => {};
const $for_content__picks = /*@__PURE__*/ _fill("__tests__/template.marko/fill/picks#2", /*@__PURE__*/ _fill_let("picks/5", ($scope) => _text($scope["#text/1"], $scope.picks)));
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$for_content__picks($scope, +$scope.picks + 1);
}));
const $for_content__setup = ($scope) => {
	$for_content__picks($scope, 0);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, label) => _text($scope["#text/0"], label);
const $for = /*@__PURE__*/ _for_of_unkeyed("#ul/0", "<li> <span> </span><button>+</button></li>", "D bD l ", $for_content__setup, $for_content__$params);
const $input_labels = ($scope, input_labels) => $for($scope, [input_labels]);
const $input = ($scope, input) => $input_labels($scope, input.labels);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
