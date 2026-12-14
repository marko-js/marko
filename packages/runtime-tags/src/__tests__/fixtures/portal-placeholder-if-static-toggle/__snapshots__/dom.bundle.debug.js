// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><div id=slot></div><main><!></main></body></html>";
const $walks = "DbDbD%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("__tests__/template.marko_3_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("dark");
	if ($scope["Portal:0"] & 1) el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_5_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $await_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "dark");
});
const $await_content__v = ($scope, v) => {
	_portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-mode", v));
	_text($scope["#text/0"], v);
};
const $await_content__$params = $await_content__v;
const $if_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_attr_add(document.body, "data-mode", "ph");
		_debug_portal_class_add(document.body, "dark");
	});
	_portal_place($scope, "#slot", (el) => $if_content__portal($scope, el));
};
const $if_content__portal = /*@__PURE__*/ _portal("<span class=ph-body>spinner</span>");
const $placeholder_content__if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $placeholder_content__on = /*@__PURE__*/ _let("on/2", ($scope) => $placeholder_content__if($scope, $scope.on ? 0 : 1));
const $placeholder_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$placeholder_content__on($scope, !$scope.on);
}));
const $placeholder_content__setup = ($scope) => {
	$placeholder_content__on($scope, true);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<button id=toggle>toggle</button><!><!>", " b%", $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("ready", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
