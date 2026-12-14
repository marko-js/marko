// tags/show-rate.marko
const $template$1 = "<em> </em>";
const $setup$2 = [[]];
_shells({ c: "c;D ;<em> </em>" });
var show_rate_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {});
});

// shop.marko
const $template = "<button> </button><button>drop</button><!><!>";
const $walks = " D l b%c";
function bankCount(p, id) {
	return p.bank[id];
}
function withDrops(base, drops, id) {
	return base + (drops[id] ?? 0);
}
const UPGRADES = [{
	id: "a",
	parts: ["x", "y"]
}, {
	id: "b",
	parts: ["y"]
}];
const $setup$1 = [[], ["a10"]];
_shells({
	a: "a !a10; D l b%;<button> </button><button>drop</button><!><!>",
	a7: "a7;b%;<!><!><!>",
	a8: "a8;b%;<!><!><!>",
	a6: [[
		["a4", "a5"],
		[],
		["d>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => ` D%c%l/${_w0}&`)("D l")};${/*@__PURE__*/ ((_w0) => `<span><!> <!></span>${_w0}`)($template$1)}`]
});
var shop_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $now__closures = /* @__PURE__ */ new Set();
	let $drops__closures;
	const p = $global().data.player;
	const proj = p.rate * 2;
	let now = 0;
	let drops = {};
	_html(`<button>${_text_mark($scope0_id, "b", now)}</button>${_el_mark($scope0_id, "a")}<button>drop</button>${_el_mark($scope0_id, "c")}`);
	_for_of(UPGRADES, (u) => {
		const $scope1_id = _scope_id();
		$drops__closures ||= /* @__PURE__ */ new Set();
		const owned = p.owned.includes(u.id);
		_if(() => {
			if (u.parts && !owned) {
				const $scope2_id = _scope_id();
				_for_of(u.parts, (part) => {
					const $scope3_id = _scope_id();
					const have = withDrops(bankCount(p, part), drops, part);
					const live = have + now * proj;
					_html(`<span${live < 2 ? " class=short" : ""}>${_text_mark($scope3_id, "b", part, 0, 0, 0)} ${_text_mark($scope3_id, "c", have, 2)}</span>${_el_mark($scope3_id, "a")}`);
					const $childScope = _peek_scope_id($scope3_id, "d", 0);
					show_rate_default({ v: proj });
					_patch_child_end();
					_patch_write($scope3_id, "wf", part, 1);
					_unfilled_if() && _patch_subscribe($scope3_id, "a0", 0, 1);
					_unfilled_if() && _patch_subscribe($scope3_id, "a1", 0, 1);
					_patch_render($scope3_id, "a2", "^^^e");
					_patch_render($scope3_id, "a3", "^^^h");
					_subscribe($drops__closures, _subscribe($now__closures, _scope($scope3_id, {
						f: part,
						h: have,
						_: _scope_with_id($scope2_id),
						d: _existing_scope($childScope)
					}), "a4"), "a5");
				}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "a6", 0, 0);
				_unfilled_if() && _patch_write($scope1_id, "wf", u?.parts);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, $scope0_page, 1, 0, 0, ["a8"]);
		_unfilled_if() && _patch_write($scope1_id, "wd", u?.id, 1);
		_unfilled_if() && _patch_write($scope1_id, "wf", u?.parts, 1);
		_scope($scope1_id, {
			d: _unfilled_if() && u?.id,
			f: _unfilled_if() && u?.parts,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "d", 1, 1, 1, 0, 0, "a7", 0, 0);
	_fill_global_subscribe("a9", $scope0_id);
	_script($scope0_id, "a10");
	_patch_let($scope0_id, "a11", now);
	_patch_let($scope0_id, "a12", drops);
	_scope($scope0_id, {
		e: p,
		h: proj,
		i: now,
		j: drops,
		n: $now__closures,
		o: $drops__closures
	}) || (_patch_write($scope0_id, "xe", p), _patch_write($scope0_id, "xh", proj));
});

// template.marko
const $Shop_withLoadAssets = withLoadAssets(() => shop_default, "a", flush, "_a");
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `b%b/${_w0}&b`)($walks)};${((_w0) => `<!><!>${_w0}<!>`)($template)}`] });
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Shop_withLoadAssets({});
	_patch_child_end();
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
