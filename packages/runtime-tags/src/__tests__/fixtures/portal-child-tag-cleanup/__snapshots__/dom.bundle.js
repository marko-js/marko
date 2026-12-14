// tags/child.marko
const $template = "<span>child</span>";
function $portal_cleanup($scope) {
	const el = document.body;
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("on");
		if ($mask & 2) el.classList.remove("other");
		if ($mask & 4) el.removeAttribute("data-x");
		if ($mask & 8) el.style.removeProperty("--z");
	}
}
_script("b0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $setup($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
}
const $input_on__OR__input_other = /*@__PURE__*/ _or(5, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "on", $scope.d));
	_portal_commit($scope, () => _portal_class_item($scope, 0, 2, document.body, "other", $scope.e));
});
const $input_on = /*@__PURE__*/ _const(3, $input_on__OR__input_other);
const $input_other = /*@__PURE__*/ _const(4, $input_on__OR__input_other);
const $input_x = ($scope, input_x) => _portal_commit($scope, () => _portal_attr($scope, 0, 4, document.body, "data-x", input_x));
const $input_z = ($scope, input_z) => _portal_commit($scope, () => _portal_style_item($scope, 0, 8, document.body, "--z", input_z));

// template.marko
const $if_content__setup = ($scope) => {
	$setup($scope.a);
	$input_on($scope.a, true);
	$input_other($scope.a, false);
	$input_x($scope.a, "hello");
	$input_z($scope.a, "10px");
};
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b"), $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$show($scope, !$scope.d);
}));
