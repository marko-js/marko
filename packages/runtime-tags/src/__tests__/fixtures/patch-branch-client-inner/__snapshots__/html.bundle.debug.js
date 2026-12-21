// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/count#4;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1), $sg__input_title = _server_guard($scope0_reason, 1), $wi__input_title = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_title__closures;
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_title__closures ||= new Set();
			_if(() => {
				if (count > 1) {
					const $scope2_id = _scope_id();
					_html(`<p>${_text_mark($scope2_id, "#text/0", input.title, $wg__input_title)}</p>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_title#1");
					_subscribe($wi__input_title && $input_title__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:6"), "__tests__/template.marko/subscribe/input_title#1", $wg__input_title);
					return 0;
				}
			}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, {
		input_title: (!$sg__input_title || _unfilled_if($scope0_reason, 0) || $input_title__closures) && input.title,
		count,
		"ClosureScopes:input_title/7": $wi__input_title && $input_title__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 1) && (!$sg__input_title || _unfilled_if($scope0_reason, 0) || $input_title__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_title#5", "input_title");
}, 1);
