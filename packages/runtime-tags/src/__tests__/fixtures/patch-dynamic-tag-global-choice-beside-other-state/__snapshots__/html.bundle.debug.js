// template.marko
const $template = "<button class=toggle> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1;D%;<div class=wrap><!></div>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l%;<button class=toggle> </button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let n = 0;
	_html(`<button class=toggle>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const Wrap = { content: _content_resume("__tests__/template.marko/content#1", ({ content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html("<div class=wrap>");
		_dynamic_tag($scope1_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope1_reason, 0));
		_html("</div>");
		_write_if($scope1_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "3:2");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/2", $global$1.p ? "p" : Wrap, {}, 10, _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("<em>hello</em>");
	}, $scope0_id), 0, $scope0_page);
	_fill_global_subscribe("__tests__/template.marko/global/$global_p#3", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:Wrap", Wrap, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		n,
		Wrap: _unfilled_if() && Wrap
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		Wrap: "3:9"
	});
}, 1);
