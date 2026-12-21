// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $catch_content = _content_resume("__tests__/template.marko/content#5", "caught");
const $Short_content = _content_resume("__tests__/template.marko/content#4", "<p>short</p>");
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $try_content__Full__OR__Short__OR__full = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/Full+Short+full#9", 1, ($scope) => $try_content__dynamicTag($scope, $scope._.full ? $scope._.Full : $scope._.Short), 2);
const $try_content__Full = /*@__PURE__*/ _closure_get("Full/9", $try_content__Full__OR__Short__OR__full);
const $try_content__setup = ($scope) => {
	$try_content__Full($scope);
	$try_content__Short($scope);
	$try_content__full($scope);
};
const $try_content__Short = /*@__PURE__*/ _closure_get("Short/10", $try_content__Full__OR__Short__OR__full);
const $try_content__full = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/full#3", "full/11", $try_content__Full__OR__Short__OR__full);
const $Full_content__input_data = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_data#2", "input_data/8", ($scope) => _text($scope["#text/0"], len($scope._.input_data)), 0, "__tests__/template.marko/subscribers/input_data#7", 0);
const $Full_content__setup = $Full_content__input_data;
const $Full_content = _content_resume("__tests__/template.marko/content#1", "<p> </p>", "D ", $Full_content__setup);
const $Full = /*@__PURE__*/ _const("Full");
const $Short = /*@__PURE__*/ _const("Short");
const $full__closure = /*@__PURE__*/ _closure($try_content__full);
const $full = /*@__PURE__*/ _fill("__tests__/template.marko/fill/full#6", /*@__PURE__*/ _fill_let("full/7", $full__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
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
