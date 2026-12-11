// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main><footer>end</footer></body></html>";
const $walks = "DbE%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("from-main");
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content2 = _content_resume("__tests__/template.marko_6*content", "loading main");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<p class=main-res> </p>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__await_promise($scope, resolveAfter("main-done", 2));
};
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "loading modal");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span class=res> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("loaded", 1));
};
const $portal_content__count = /*@__PURE__*/ _closure_get("count/4", ($scope) => _text($scope["#text/1"], $scope._.count), 0, "__tests__/template.marko_1_count#0:3/subscribe");
const $portal_content__try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $portal_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, +$scope._.count + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__try($scope);
	$portal_content__setup__script($scope);
};
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let("count/3", $count__closure);
const $portal = /*@__PURE__*/ _portal("#portal/2", "<div class=modal><button class=inc> </button><!></div>", "D D l%", $portal_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "from-main");
	$count($scope, 0);
	$portal($scope, document.body);
	$try($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
