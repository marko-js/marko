// template.marko
const $template = "<button id=a>A</button><output> </output>";
const $walks = "bD l";
function $portal_detach($scope, el) {
	const $mask = $scope["Portal:1"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("on");
		if ($mask & 2) el.removeAttribute("data-big");
		$scope["Portal:1"] = 0;
	}
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:2"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $hits__script = _script("__tests__/template.marko_0_hits#8", ($scope) => _portal_on($scope, 0, _portal_resolve($scope["Portal:2"]), "click", function() {
	$hits($scope, +$scope.hits + 1);
}));
const $hits = /*@__PURE__*/ _let("hits/8", ($scope) => {
	_text($scope["#text/0"], $scope.hits);
	$hits__script($scope);
});
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	$hits($scope, 0);
}
const $input_target__OR__input_on__OR__input_big = /*@__PURE__*/ _or(7, ($scope) => _portal_with($scope, $scope.input_target, (el) => {
	const $prev = _portal_resolve($scope["Portal:2"]);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope["Portal:2"] = el;
		_portal_on_move($scope, 0, el);
	}
	_portal_class_item($scope, 1, 1, el, "on", $scope.input_on);
	_portal_attr($scope, 1, 2, el, "data-big", JSON.stringify($scope.input_big));
}), 2);
const $input_target = /*@__PURE__*/ _const("input_target", $input_target__OR__input_on__OR__input_big);
const $input_on = /*@__PURE__*/ _const("input_on", $input_target__OR__input_on__OR__input_big);
const $input_big = /*@__PURE__*/ _const("input_big", $input_target__OR__input_on__OR__input_big);
const $input = ($scope, input) => {
	$input_target($scope, input.target);
	$input_on($scope, input.on);
	$input_big($scope, input.big);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
