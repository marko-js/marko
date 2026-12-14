// template.marko
const $template = "";
const $walks = "";
const $portal = /*@__PURE__*/ _portal("<span></span>");
function $setup($scope) {
	$scope["BranchScopes:#portal/0"] = $portal;
}
const $input_target = ($scope, input_target) => _portal_place($scope, input_target, (el) => _portal_move($scope, "BranchScopes:#portal/0", el));
const $input = ($scope, input) => $input_target($scope, input.target);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup, $input);
