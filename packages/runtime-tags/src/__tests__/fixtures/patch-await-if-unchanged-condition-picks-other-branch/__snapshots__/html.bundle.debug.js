// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; D%;<main><!></main>"],
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<main${_attr_class(input.title, $scope0_id, "#main/0", $scope0_reason, 0)}>`);
	_await($scope0_id, "#text/1", resolveAfter(input.title, 1), (title) => {
		const $scope1_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_AWAIT_BRANCH_SHOWN__) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", title, $wg__input_title, $scope0_reason, 0)}</b>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko_2_title#1:2/setup");
				_scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
	}, 1, 0, 0, 0, $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_title)}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
