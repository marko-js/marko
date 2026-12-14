// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("a2", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $catch_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_attr(document.body, "data-mode", "inner");
	_attr_class_names(document.body, "dark", 1);
});
const $catch_content = _content("a3", "<span class=caught>inner-caught</span>", 0, $catch_content__setup);
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_attr(document.body, "data-mode", "outer-ph");
	_attr_class_names(document.body, "dark", 1);
});
const $placeholder_content__if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $placeholder_content__on = /*@__PURE__*/ _let(2, ($scope) => $placeholder_content__if($scope, $scope.c ? 0 : 1));
const $placeholder_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$placeholder_content__on($scope, !$scope.c);
}));
const $placeholder_content__setup = ($scope) => {
	$placeholder_content__on($scope, false);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content("a4", "<button id=on>toggle</button><!><!>", " b%", $placeholder_content__setup);
