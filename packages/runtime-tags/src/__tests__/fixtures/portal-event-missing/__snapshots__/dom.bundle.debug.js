// template.marko
const $template = "";
const $walks = "";
const $input_target = ($scope, input_target) => _portal_with($scope, input_target, (el) => {
	const $prev = _portal_resolve($scope["Portal:1"]);
	if ($prev !== el) {
		$scope["Portal:1"] = el;
		_portal_on_move($scope, 0, el);
	}
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _portal_on($scope, 0, _portal_resolve($scope["Portal:1"]), "click", function() {
	console.log("click");
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_target($scope, input.target);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup, $input);
