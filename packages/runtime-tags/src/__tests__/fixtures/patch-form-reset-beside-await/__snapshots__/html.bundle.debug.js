// template.marko
const $template = "<!><!><form method=POST action=/save><input name=text></form><!><!>";
const $walks = "b%bD l%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%bD l%;<!><!><form method=POST action=/save><input name=text></form><!><!>"],
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_created = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.shown, (shown) => {
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", shown, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "#input/1", input.text, 0, 1, $scope0_reason, 1)} name=text>${_el_mark($scope0_id, "#input/1", _write_guard($scope0_reason, 1))}</form>`);
	_if(() => {
		if (input.created) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.created, (created) => {
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "#text/0", created, $wg__input_created, $scope0_reason, 2)}</p>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "8:4");
			}, 1, 0, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_created#0:7/setup");
			_write_if($scope0_reason, 2) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, $wg__input_created, 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
