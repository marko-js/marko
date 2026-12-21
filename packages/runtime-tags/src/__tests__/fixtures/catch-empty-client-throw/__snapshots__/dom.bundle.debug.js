// template.marko
const $template = "<button>fail</button><!><!><!>";
const $walks = " b%b%c";
function boom() {
	throw new Error("boom");
}
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content2__failed = /*@__PURE__*/ _closure_get("failed/4", ($scope) => _text($scope["#text/0"], $scope._.failed >= 2 ? boom() : "second"), 0, "__tests__/template.marko/subscribe/failed#2");
const $try_content2__setup = $try_content2__failed;
const $try_content__failed = /*@__PURE__*/ _closure_get("failed/4", ($scope) => _text($scope["#text/0"], $scope._.failed >= 1 ? boom() : "first"), 0, "__tests__/template.marko/subscribe/failed#1");
const $try_content__setup = $try_content__failed;
const $failed__closure = /*@__PURE__*/ _closure($try_content__failed, $try_content2__failed);
const $failed = /*@__PURE__*/ _let("failed/3", $failed__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<span> </span>", "D ", $try_content__setup, 0, 1);
const $try2 = /*@__PURE__*/ _try("#text/2", "<span> </span>", "D ", $try_content2__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$failed($scope, +$scope.failed + 1);
}));
function $setup($scope) {
	$failed($scope, 0);
	$try($scope);
	$try2($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
