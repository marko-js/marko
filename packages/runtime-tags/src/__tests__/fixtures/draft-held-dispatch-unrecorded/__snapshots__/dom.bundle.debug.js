// template.marko
const $template = "<p> </p><a href=/x class=plain>plain</a><button>type</button>";
const $walks = "D l b b";
const $q = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_q#6/fill", "q/6", ($scope) => _text($scope["#text/0"], $scope.q));
const $input_q = $q;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#a/1"], "click", function() {
		$q($scope, "clicked");
	});
	_on($scope["#button/2"], "click", function() {
		$q($scope, "typed");
	});
});
const $setup = $setup__script;
const $input = ($scope, input) => $input_q($scope, input.q);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
