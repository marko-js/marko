// template.marko
const $template = "<a href=/next><!> <!></a><!><!>";
const $walks = " D%c%l%c";
const $setup = [[], ["__tests__/template.marko_0_next#11"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_next#11; D%c%l%;<a href=/next><!> <!></a><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = 1;
	const $nextFn = _resume_scoped(function() {
		page++;
	}, "__tests__/template.marko_0/nextFn2", $scope0_id);
	let [next, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#10/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", pending ? "loading" : "ready")} ${_text_mark($scope0_id, "#text/2", page, 2)}</a>${_el_mark($scope0_id, "#a/0")}`);
	_if(() => {
		if (globalThis.__PATCH_ACTION_REJECT__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:6/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, 0, 1, 0, 0, ["__tests__/template.marko_1*shell"], 0, 0);
	_script($scope0_id, "__tests__/template.marko_0_next#11");
	_patch_let($scope0_id, "__tests__/template.marko_0_page#7/fill", page, 1, 0, 0);
	_scope($scope0_id, {
		page,
		$nextFn,
		next
	}, "__tests__/template.marko", 0, {
		page: "1:8",
		$nextFn: 0,
		next: "2:10"
	});
}, 1);
