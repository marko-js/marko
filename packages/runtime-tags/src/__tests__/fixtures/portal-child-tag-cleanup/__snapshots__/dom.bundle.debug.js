// tags/child.marko
const $template$1 = "<span>child</span>";
const $walks$1 = "b";
function $portal_cleanup$1($scope) {
	const el = document.body;
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("on");
		if ($mask & 2) el.classList.remove("other");
		if ($mask & 4) el.removeAttribute("data-x");
		if ($mask & 8) el.style.removeProperty("--z");
	}
}
_script("__tests__/tags/child.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup$1));
function $setup$1($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup$1);
	});
}
const $input_on__OR__input_other = /*@__PURE__*/ _or(5, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "on", $scope.input_on));
	_portal_commit($scope, () => _portal_class_item($scope, 0, 2, document.body, "other", $scope.input_other));
});
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_other);
const $input_other = /*@__PURE__*/ _const("input_other", $input_on__OR__input_other);
const $input_x = ($scope, input_x) => _portal_commit($scope, () => _portal_attr($scope, 0, 4, document.body, "data-x", input_x));
const $input_z = ($scope, input_z) => _portal_commit($scope, () => _portal_style_item($scope, 0, 8, document.body, "--z", input_z));
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_other($scope, input.other);
	$input_x($scope, input.x);
	$input_z($scope, input.z);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b", $setup$1, $input);

// template.marko
const $template = "<!><!><button id=toggle>Toggle</button>";
const $walks = "b%b b";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("other");
}
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_on($scope["#childScope/0"], true);
	$input_other($scope["#childScope/0"], false);
	$input_x($scope["#childScope/0"], "hello");
	$input_z($scope["#childScope/0"], "10px");
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "other");
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
