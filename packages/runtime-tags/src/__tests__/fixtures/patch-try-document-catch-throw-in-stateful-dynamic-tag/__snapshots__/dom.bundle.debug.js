// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $catch_content = _content_resume("__tests__/template.marko_4*content", "caught");
const $Short_content = _content_resume("__tests__/template.marko_3*content", "<p>short</p>");
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $try_content__Full__OR__Short__OR__full = /*@__PURE__*/ _or(1, ($scope) => $try_content__dynamicTag($scope, $scope._.full ? $scope._.Full : $scope._.Short), "__tests__/template.marko_2_Full#0:5_Short#0:6_full#0:7/setup", 2);
const $try_content__Full = /*@__PURE__*/ _closure_get("Full/9", $try_content__Full__OR__Short__OR__full);
const $try_content__setup = ($scope) => {
	$try_content__Full($scope);
	$try_content__Short($scope);
	$try_content__full($scope);
};
const $try_content__Short = /*@__PURE__*/ _closure_get("Short/10", $try_content__Full__OR__Short__OR__full);
const $try_content__full = /*@__PURE__*/ _closure_get("full/11", $try_content__Full__OR__Short__OR__full, "__tests__/template.marko_2_full#0:7/subscribe");
const $Full_content__input_data = /*@__PURE__*/ _closure_get("input_data/8", ($scope) => _text($scope["#text/0"], len($scope._.input_data)), "__tests__/template.marko_1_input_data#0:4/subscribe", 0, "__tests__/template.marko_0_input_data#4/subscribers", 0);
const $Full_content__setup = $Full_content__input_data;
const $Full_content = _content_resume("__tests__/template.marko_1*content", "<p> </p>", "D ", $Full_content__setup);
const $Full = /*@__PURE__*/ _const("Full");
const $Short = /*@__PURE__*/ _const("Short");
const $full__closure = /*@__PURE__*/ _closure($try_content__full);
const $full = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_full#7/fill", "full/7", $full__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$full($scope, !$scope.full);
}));
function $setup($scope) {
	$Full($scope, { content: $Full_content($scope) });
	$Short($scope, { content: $Short_content($scope) });
	$full($scope, true);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_data($scope, input.data);
const $input_data__closure = /*@__PURE__*/ _closure($Full_content__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
