// template.marko
function $portal_cleanup($scope) {
	document.body.classList.remove("busy");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	document.body.removeAttribute("data-mode");
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	document.body.classList.remove("failed");
}
_script("a3", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
function $portal_cleanup4($scope) {
	const el = document.body;
	if ($scope.S0 & 1) el.removeAttribute("data-error");
}
_script("a4", ($scope) => _portal_cleanup($scope, $portal_cleanup4));
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $portal_content2__portal = /*@__PURE__*/ _portal("<em>nested</em>");
const $portal_content2__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup3);
	_attr_class_names(document.body, "failed", 1);
	$portal_content2__portal($scope, document.body);
});
const $catch_content__portal = /*@__PURE__*/ _portal("<span id=failure>failed</span>", 0, $portal_content2__setup);
const $catch_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup4);
	$catch_content__portal($scope, document.body);
});
const $catch_content__$params = ($scope, err) => _portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-error", err?.message));
const $catch_content = _content("a6", "<span>error</span>", 0, $catch_content__setup, $catch_content__$params);
const $placeholder_content2 = _content("a5", "<span>loading</span>");
const $await_content2 = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__await_promise($scope, rejectAfter(/* @__PURE__ */ new Error("fail"), 1));
};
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
const $if_content__try = /*@__PURE__*/ _try(0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__try2 = /*@__PURE__*/ _try(1, "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2, $catch_content);
const $if_content__setup = ($scope) => {
	$if_content__try($scope);
	$if_content__try2($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!><!>", "b%b%", $if_content__setup);
const $open = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a7", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
