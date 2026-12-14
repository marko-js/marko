// tags/show-rate.marko
const $template$2 = "<em> </em>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/show-rate.marko": "__tests__/tags/show-rate.marko;D ;<em> </em>" });
var show_rate_default = _template("__tests__/tags/show-rate.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {}, "__tests__/tags/show-rate.marko", 0);
});

// shop.marko
const $template$1 = "<button> </button><button>drop</button><!><!>";
const $walks$1 = " D l b%c";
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
const $setup$1 = [[], ["__tests__/shop.marko_0"]];
_shells({
	"__tests__/shop.marko": "__tests__/shop.marko !__tests__/shop.marko_0; D l b%;<button> </button><button>drop</button><!><!>",
	"__tests__/shop.marko_1*shell": "__tests__/shop.marko_1*shell;b%;<!><!><!>",
	"__tests__/shop.marko_2*shell": "__tests__/shop.marko_2*shell;b%;<!><!><!>",
	"__tests__/shop.marko_3*shell": [[
		["__tests__/shop.marko_3_now#0:8/subscribe", "__tests__/shop.marko_3_drops#0:9/subscribe"],
		[],
		["#childScope/3>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => ` D%c%l/${_w0}&`)("D l")};${/*@__PURE__*/ ((_w0) => `<span><!> <!></span>${_w0}`)($template$2)}`]
});
var shop_default = _template("__tests__/shop.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $now__closures = new Set();
	let $drops__closures;
	const $global$1 = $global();
	const p = $global$1.data.player;
	const proj = p.rate * 2;
	let now = 0;
	let drops = {};
	_html(`<button>${_text_mark($scope0_id, "#text/1", now)}</button>${_el_mark($scope0_id, "#button/0")}<button>drop</button>${_el_mark($scope0_id, "#button/2")}`);
	_for_of(UPGRADES, (u) => {
		const $scope1_id = _scope_id();
		$drops__closures ||= new Set();
		const owned = p.owned.includes(u.id);
		_if(() => {
			if (u.parts && !owned) {
				const $scope2_id = _scope_id();
				_for_of(u.parts, (part) => {
					const $scope3_id = _scope_id();
					const have = withDrops(bankCount(p, part), drops, part);
					const live = have + now * proj;
					_html(`<span${live < 2 ? " class=short" : ""}>${_text_mark($scope3_id, "#text/1", part, 0, 0, 0)} ${_text_mark($scope3_id, "#text/2", have, 2)}</span>${_el_mark($scope3_id, "#span/0")}`);
					const $childScope = _peek_scope_id($scope3_id, "#childScope/3", 0);
					show_rate_default({ v: proj });
					_patch_child_end();
					_patch_write($scope3_id, "PatchWrite:part", part, 1);
					_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/shop.marko_3_p#0:4/subscribe", 0, 1);
					_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/shop.marko_3_proj#0:7/subscribe", 0, 1);
					_patch_render($scope3_id, "__tests__/shop.marko_3_p#0:4_drops#0:9_part#5/setup", "^^^p");
					_patch_render($scope3_id, "__tests__/shop.marko_3_proj#0:7_now#0:8_have#7/setup", "^^^proj");
					_subscribe($drops__closures, _subscribe($now__closures, _scope($scope3_id, {
						part,
						have,
						_: _scope_with_id($scope2_id),
						"#childScope/3": _existing_scope($childScope)
					}, "__tests__/shop.marko", "20:6", {
						part: "20:10",
						have: "21:14"
					}), "__tests__/shop.marko_3_now#0:8/subscribe"), "__tests__/shop.marko_3_drops#0:9/subscribe");
				}, 0, $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/shop.marko_3*shell", 0, 0);
				_unfilled_if() && _patch_write($scope1_id, "PatchWrite:u_parts", u?.parts);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/shop.marko", "19:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/shop.marko_2*shell"]);
		_unfilled_if() && _patch_write($scope1_id, "PatchWrite:u_id", u?.id, 1);
		_unfilled_if() && _patch_write($scope1_id, "PatchWrite:u_parts", u?.parts, 1);
		_scope($scope1_id, {
			u_id: _unfilled_if() && u?.id,
			u_parts: _unfilled_if() && u?.parts,
			_: _scope_with_id($scope0_id)
		}, "__tests__/shop.marko", "17:2", {
			u_id: ["u.id", "17:6"],
			u_parts: ["u.parts", "17:6"]
		});
	}, 0, $scope0_id, "#text/3", 1, 1, 1, 0, 0, "__tests__/shop.marko_1*shell", 0, 0);
	_fill_global_subscribe("__tests__/shop.marko_0_$global_data#6", $scope0_id);
	_script($scope0_id, "__tests__/shop.marko_0");
	_patch_let($scope0_id, "__tests__/shop.marko_0_now#8/fill", now);
	_patch_let($scope0_id, "__tests__/shop.marko_0_drops#9/fill", drops);
	_scope($scope0_id, {
		p,
		proj,
		now,
		drops,
		"ClosureScopes:now/13": $now__closures,
		"ClosureScopes:drops/14": $drops__closures
	}, "__tests__/shop.marko", 0, {
		p: "11:8",
		proj: "12:8",
		now: "13:6",
		drops: "14:6"
	}) || (_patch_write($scope0_id, "PatchMarkedWrite:p", p), _patch_write($scope0_id, "PatchMarkedWrite:proj", proj));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1);
const $Shop_withLoadAssets = withLoadAssets(() => shop_default, "__tests__/shop.marko", flush, "ready:__tests__/shop.marko");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b%b/${_w0}&b`)($walks$1)};${((_w0) => `<!><!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	$Shop_withLoadAssets({});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
