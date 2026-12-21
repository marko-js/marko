// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 !;D ;<p> </p>"
});
function $f(v) {
	return v;
}
_resume("__tests__/template.marko/fn/$f#0", $f);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_w = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = "a";
			const f = $f;
			let y = f(x);
			_html(`<p>${_text_mark($scope1_id, "#text/0", y + input.w)}</p>`);
			_patch_write($scope1_id, "PatchWrite:f", f, 1);
			_patch_render($scope1_id, "__tests__/template.marko/setup/input_w+y#4", _filled_guard($scope0_reason, 1) && "^input_w");
			_patch_let($scope1_id, "__tests__/template.marko/fill/y#2", y);
			_scope($scope1_id, {
				f,
				y: _write_if($scope0_reason, 1) && y,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", {
				f: "3:10",
				y: "4:8"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	$fg__input_w && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_w#3", "input_w");
	_scope($scope0_id, { input_w: input.w }, "__tests__/template.marko", 0, { input_w: ["input.w"] }) || $fg__input_w && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !_server_guard($scope0_reason, 1));
}, 1);
