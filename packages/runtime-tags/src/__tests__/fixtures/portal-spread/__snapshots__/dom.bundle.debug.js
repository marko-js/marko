// template.marko
const $template = "<button id=go>go</button><div></div><input>";
const $walks = " b b b";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.removeAttribute("data-mode");
		el.classList.remove("extra");
		el.style.removeProperty("--x");
	}
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		el.removeAttribute("data-other");
		el.classList.remove("keep");
	}
}
const $open__script = _script("__tests__/template.marko_0_open#5", ($scope) => {
	_attrs_script($scope, "#div/1");
	_attrs_script($scope, "#input/2");
});
const $open = /*@__PURE__*/ _let("open/5", ($scope) => {
	_attrs_content($scope, "#div/1", {
		id: "a",
		...$scope.open ? {
			title: "blue",
			class: "light",
			style: "color:red"
		} : {}
	});
	_attrs_partial($scope, "#input/2", {
		id: "partial",
		...$scope.open ? { title: "hint" } : {}
	}, {
		value: 1,
		valueChange: 1
	});
	$open__script($scope);
});
const $value = /*@__PURE__*/ _let("value/6", ($scope) => _attr_input_value($scope, "#input/2", $scope.value, $valueChange($scope)));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$open($scope, !$scope.open);
	});
	_attr_input_value_script($scope, "#input/2");
});
function $setup($scope) {
	_portal_with($scope, "#a", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_attr_add(el, "data-mode", "extra");
		_debug_portal_class_add(el, "extra");
		_portal_style_add(el, "--x", "1!important");
	}, 0);
	_portal_with($scope, "#partial", (el) => {
		_portal_cleanup($scope, $portal_cleanup2);
		_debug_portal_attr_add(el, "data-other", "yes");
		_debug_portal_class_add(el, "keep");
	}, 1);
	$open($scope, true);
	$value($scope, "test");
	$setup__script($scope);
}
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
