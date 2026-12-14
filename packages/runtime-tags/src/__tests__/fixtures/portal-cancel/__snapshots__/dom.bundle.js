// template.marko
function $portal_cleanup($scope) {
	document.body.classList.remove("busy");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	document.body.removeAttribute("data-mode");
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $await_content__portal = /*@__PURE__*/ _portal("<span id=late>late</span>");
const $await_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_attr(document.body, "data-mode", "done");
	$await_content__portal($scope, document.body);
});
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_attr_class_names(document.body, "busy", 1);
});
const $placeholder_content = _content("a2", "<span>loading</span>", 0, $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content));
const $open = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
