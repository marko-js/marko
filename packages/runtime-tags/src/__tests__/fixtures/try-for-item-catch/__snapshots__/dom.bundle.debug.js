// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err);
const $catch_content = _content_resume("__tests__/template.marko/content#4", " ", " ", 0, $catch_content__$params);
const $for_content__clickCount = /*@__PURE__*/ _closure_get("clickCount/3", ($scope) => _text($scope["#text/0"], (() => {
	if ($scope._._.clickCount > 1) throw new Error("ERROR!");
})()), ($scope) => $scope._._, "__tests__/template.marko/subscribe/clickCount#3");
const $for_content__setup = $for_content__clickCount;
const $try_content__clickCount__script = _script("__tests__/template.marko/effect/clickCount#0", ($scope) => _debug_el_read($scope._["#div/0"]).textContent = $scope._.clickCount);
const $try_content__clickCount = /*@__PURE__*/ _closure_get("clickCount/3", $try_content__clickCount__script, 0, "__tests__/template.marko/subscribe/clickCount#2");
const $try_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "-- <!>", "b%", $for_content__setup);
const $try_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$clickCount($scope._, +$scope._.clickCount + 1);
}));
const $try_content__setup = ($scope) => {
	$try_content__clickCount($scope);
	$try_content__for($scope, [[1, 2]]);
	$try_content__setup__script($scope);
};
const $clickCount__closure = /*@__PURE__*/ _closure($try_content__clickCount, $for_content__clickCount);
const $clickCount = /*@__PURE__*/ _let("clickCount/2", $clickCount__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<button>inc</button><!><!>", " b%", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$clickCount($scope, 0);
	$try($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
