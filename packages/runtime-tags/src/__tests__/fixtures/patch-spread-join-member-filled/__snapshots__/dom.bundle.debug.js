// template.marko
const $template = "<div>x</div><!><!>";
const $walks = " b%c";
const $try_content__input_id = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_id#3", "input_id/7", ($scope) => _text($scope["#text/0"], $scope._.input_id));
const $try_content__setup = $try_content__input_id;
const $placeholder_content__input_id = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_id#2", "input_id/7", ($scope) => _text($scope["#text/0"], $scope._.input_id), 0, "__tests__/template.marko/subscribers/input_id#5", 0);
const $placeholder_content__setup = $placeholder_content__input_id;
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "loading <!>", "b%", $placeholder_content__setup);
const $input_which__OR__input_id__script = _script("__tests__/template.marko/effect/input_which+input_id#0", ($scope) => _attrs_script($scope, "#div/0"));
const $input_which__OR__input_id = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_which+input_id#4", 6, ($scope) => {
	_attrs($scope, "#div/0", $scope.input_which ? {
		class: "one",
		title: $scope.input_id
	} : { class: "two" });
	$input_which__OR__input_id__script($scope);
});
const $input_which = /*@__PURE__*/ _const("input_which", $input_which__OR__input_id);
const $input_id__closure = /*@__PURE__*/ _closure($placeholder_content__input_id, $try_content__input_id);
const $input_id = /*@__PURE__*/ _const("input_id", ($scope) => {
	$input_which__OR__input_id($scope);
	$input_id__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_which($scope, input.which);
	$input_id($scope, input.id);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
