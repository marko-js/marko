// tags/thrower.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var thrower_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<p>${_escape(boom("body"))}</p>`);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, { c: open });
});

// template.marko
function log(message) {
	console.log(`render ${message}`);
	return message;
}
_shells({
	a1: "a1",
	a2: [[
		["a0"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($template)}`],
	a: "a;b%;<!><!><!>",
	a5: [[[[
		"Tb",
		"a2",
		"a1"
	]], ["a3"]], "; b%;<button>outer</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__outerOn__closures = /* @__PURE__ */ new Set();
			let outerOn = true;
			_html(`<button>outer</button>${_el_mark($scope1_id, "a")}`);
			_try($scope1_id, "b", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				thrower_default({});
				_patch_child_end();
				_html(`<span>${_text_mark($scope2_id, "b", log(`in body ${outerOn}`))}</span>`);
				_subscribe($if_content__outerOn__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), "a0");
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {});
			}, 0, "a1", "a2");
			_script($scope1_id, "a3");
			_patch_let($scope1_id, "a4", outerOn);
			_scope($scope1_id, {
				c: outerOn,
				d: $if_content__outerOn__closures
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
