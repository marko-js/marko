// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/expand#4;D%b%;<li><!><!></li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_note = _write_guard($scope0_reason, 1), $sg__input_note = _server_guard($scope0_reason, 1), $wi__input_note = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_note__closures;
	let expand = false;
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		$input_note__closures ||= new Set();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}`);
		_if(() => {
			if (expand) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note)}</p>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_note#1");
				_subscribe($wi__input_note && $input_note__closures, _scope($scope2_id, {}, "__tests__/template.marko", "6:8"), "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
		_html("</li>");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/expand#2", expand);
	_scope($scope0_id, {
		input_note: (!$sg__input_note || _unfilled_if($scope0_reason, 0) || $input_note__closures) && input.note,
		expand,
		"ClosureScopes:input_note/7": $wi__input_note && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		expand: "1:6"
	}) || _filled_guard($scope0_reason, 1) && (!$sg__input_note || _unfilled_if($scope0_reason, 0) || $input_note__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !$sg__input_note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note");
}, 1);
