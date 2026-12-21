// template.marko
const $Tree_content2__walks = "b%c";
const $Tree_content2__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<div>x${_w0}</div><button>inc</button>`)($Tree_content2__template);
const $walks = /*@__PURE__*/ ((_w0) => `Db/${_w0}&l b`)($Tree_content2__walks);
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1 __tests__/template.marko/subscribe/n#2",
	"__tests__/template.marko": `__tests__/template.marko !__tests__/template.marko/effect#0;${((_w0) => `Db/${_w0}&l b`)($Tree_content2__walks)};${((_w0) => `<div>x${_w0}</div><button>inc</button>`)($Tree_content2__template)}`,
	"__tests__/template.marko/shell#7": `__tests__/template.marko/shell#7;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content2__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content2__template)}`,
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_depth = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 0;
	const Tree = { content: _content("__tests__/template.marko/content#3", ({ depth, content }) => {
		const $scope2_id = _scope_id();
		const $Tree_content2__content__closures = new Set();
		const $scope2_reason = _scope_reason(), $uf__depth = _updates_from($scope2_reason, 1), $wi__depth__OR__content = _write_if($scope2_reason, 0), $ui__depth = _unfilled_if($scope2_reason, 1);
		_if(() => {
			if (depth) {
				const $scope3_id = _scope_id();
				_set_scope_reason($uf__depth << 1 | $uf__depth << 3);
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 1);
				Tree.content({
					depth: depth - 1,
					content: _content_resume("__tests__/template.marko/content#4", () => {
						const $scope4_reason = _scope_reason();
						const $scope4_id = _scope_id();
						_dynamic_tag($scope4_id, "#text/0", content, {}, 2, 0, 0, 0, $scope2_reason, 2);
						$wi__depth__OR__content && _scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "4:6");
					}, $scope3_id)
				});
				_patch_child_end();
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko/setup/depth#8");
				_scope($scope3_id, {
					_: $wi__depth__OR__content && _scope_with_id($scope2_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "3:4");
				return 0;
			} else {
				const $scope5_id = _scope_id();
				_dynamic_tag($scope5_id, "#text/0", content, {}, 2, 0, 0, 0, $scope2_reason, 2);
				$wi__depth__OR__content && _scope($scope5_id, {}, "__tests__/template.marko", "8:4");
				return 1;
			}
		}, $scope2_id, "#text/0", 1, _write_guard($scope2_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#7", "__tests__/template.marko/shell#9"], $scope2_reason, 1);
		$wi__depth__OR__content && _scope($scope2_id, { content: _write_if($scope2_reason, 1) && $ui__depth && content }, "__tests__/template.marko", "2:2", { content: "2:23" }) || _filled_guard($scope2_reason, 2) && $ui__depth && _patch_write($scope2_id, "PatchMarkedWrite:content", content, 1);
	}, $scope0_id) };
	_html("<div>x");
	_set_scope_reason($uf__input_depth << 1 | $uf__input_depth << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 2);
	Tree.content({
		depth: input.depth,
		content: _content_resume("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`${_text_mark($scope1_id, "#text/0", n, 2)}!`);
			_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:8"), "__tests__/template.marko/subscribe/n#2");
		}, $scope0_id)
	});
	_patch_child_end();
	_html(`</div><button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#6", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/6": $n__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
