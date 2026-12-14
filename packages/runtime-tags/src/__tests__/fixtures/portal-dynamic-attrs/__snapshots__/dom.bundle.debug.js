// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!><button class=toggle>toggle</button><button class=color>color</button><button class=cls>cls</button></main></body></html>";
const $walks = "DbE%b b b n";
function $portal_cleanup($scope) {
	const el = document.documentElement;
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("dark");
		if ($mask & 2) el.style.removeProperty("--brand");
		if ($mask & 4) el.removeAttribute("data-mode");
	}
}
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("modal-open");
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	_portal_class_cleanup($scope, 0, el);
}
_script("__tests__/template.marko_1_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $if_content__cls = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _portal_commit($scope, () => _portal_class($scope, 0, document.body, $scope._.cls)));
const $if_content__setup = ($scope) => {
	$if_content__cls._($scope);
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup2);
		_debug_portal_class_add(document.body, "modal-open");
	});
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup3);
	});
};
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/5", ($scope) => {
	_portal_class_item($scope, 0, 1, document.documentElement, "dark", $scope.open);
	_portal_attr($scope, 0, 4, document.documentElement, "data-mode", $scope.open && "on");
	$if($scope, $scope.open ? 0 : 1);
});
const $color = /*@__PURE__*/ _let("color/6", ($scope) => _portal_style_item($scope, 0, 2, document.documentElement, "--brand", $scope.color));
const $cls = /*@__PURE__*/ _let("cls/7", $if_content__cls);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$open($scope, !$scope.open);
	});
	_on($scope["#button/2"], "click", function() {
		$color($scope, $scope.color === "red" ? "blue" : "red");
	});
	_on($scope["#button/3"], "click", function() {
		$cls($scope, $scope.cls === "extra" ? "other" : "extra");
	});
});
function $setup($scope) {
	_portal_claim(document.documentElement);
	_portal_cleanup($scope, $portal_cleanup);
	$open($scope, true);
	$color($scope, "red");
	$cls($scope, "extra");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
