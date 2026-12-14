// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><div></div></body></html>";
const $walks = "DbD m";
const $slotId = ($scope, slotId) => {
	_attr($scope["#div/0"], "id", slotId);
	_portal_place($scope, `#${slotId}`, (el) => _portal_move($scope, "BranchScopes:#portal/1", el));
};
function $setup($scope) {
	$scope["BranchScopes:#portal/1"] = $portal;
	$slotId($scope, _id($scope));
}
const $portal = /*@__PURE__*/ _portal("<span class=teleported>Static</span>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
