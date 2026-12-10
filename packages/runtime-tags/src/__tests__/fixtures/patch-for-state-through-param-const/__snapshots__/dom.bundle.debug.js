// template.marko
const $template = "<button>load</button><!><!>";
const $walks = " b%c";
const $for_content__setup = ($scope) => _text($scope["#text/0"], $scope["#LoopKey"]);
const $for = /*@__PURE__*/ _for_of("#text/1", "<div> </div>", "D ", $for_content__setup);
const $input_active__OR__shown = /*@__PURE__*/ _or(10, ($scope) => $for($scope, [$scope.input_active ? $scope.shown : $scope.shown.slice(0, 1), "id"]), "__tests__/template.marko_0_input_active#5_shown#9/setup");
const $shown = /*@__PURE__*/ _const("shown", $input_active__OR__shown);
const $sessions__OR__ws = /*@__PURE__*/ _or(8, ($scope) => $shown($scope, $scope.ws ? $scope.sessions ?? $scope.ws.sessions : []), "__tests__/template.marko_0_sessions#6_ws#7/setup");
const $sessions = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_sessions#6/fill", "sessions/6", $sessions__OR__ws);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$sessions($scope, [{ id: "c" }]);
}));
function $setup($scope) {
	$sessions($scope, null);
	$setup__script($scope);
}
const $ws = /*@__PURE__*/ _const("ws", $sessions__OR__ws);
const $input_workspace = $ws;
const $input_active = /*@__PURE__*/ _const("input_active", $input_active__OR__shown);
const $input = ($scope, input) => {
	$input_workspace($scope, input.workspace);
	$input_active($scope, input.active);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
