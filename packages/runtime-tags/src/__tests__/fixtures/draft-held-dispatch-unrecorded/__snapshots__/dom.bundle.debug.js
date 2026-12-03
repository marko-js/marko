// template.marko
const $template = "<p> </p><a href=/x class=plain>plain</a><a href=/y class=go>go</a><button>type</button>";
const $walks = "D l b b b";
const $q = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_q#7/fill", "q/7", ($scope) => _text($scope["#text/0"], $scope.q));
const $input_q = $q;
const $go__script = _script("__tests__/template.marko_0_go#9", ($scope) => _on($scope["#a/2"], "click", $scope.go));
const $go = _action_resume(_let("go/9", $go__script), "go/9", 0, 0, "__tests__/template.marko_0_go#9/action");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#a/1"], "click", function() {
		$q($scope, "clicked");
	});
	_on($scope["#button/3"], "click", function() {
		$q($scope, "typed");
	});
});
function $setup($scope) {
	$go($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_q($scope, input.q);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
