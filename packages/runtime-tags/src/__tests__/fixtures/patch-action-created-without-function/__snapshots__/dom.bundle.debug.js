// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__$pattern = _action_resume(_let("$pattern/2", ($scope) => {
	$if_content__busy($scope, $scope.$pattern[0]);
	$if_content__pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_1_$pattern#2/action", 0, 1);
const $if_content__busy = /*@__PURE__*/ _const("busy");
const $if_content__pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "busy" : "idle"));
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.busy();
}));
const $if_content__setup = ($scope) => {
	$if_content__$pattern($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button> </button>", " D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
