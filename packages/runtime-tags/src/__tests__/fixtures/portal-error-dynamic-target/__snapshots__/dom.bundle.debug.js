// template.marko
const $template = "";
const $walks = "";
function $portal_detach($scope, el) {
	el.classList.remove("x");
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
}
const $input_target = ($scope, input_target) => _portal_with($scope, input_target, (el, fresh) => {
	if (fresh) {
		_debug_portal_class_add(el, "x");
	}
}, 0, $portal_detach);
const $input = ($scope, input) => $input_target($scope, input.target);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup, $input);
