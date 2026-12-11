// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let active = true;
	let count = 1;
	let open = false;
	let target = "body";
	_html("<div id=slot></div>");
	_portal_class("html", ["app", { "is-active": active }]);
	_portal_attr("html", "data-mode", "on");
	_portal_resume($scope0_id, "a0");
	_portal_class("body", { active });
	_portal_style("body", { "--root": count });
	_portal_resume($scope0_id, "a1");
	_if(() => {}, $scope0_id, "a");
	_html(`<button id=toggle-active>Active</button>${_el_mark($scope0_id, "b")}<button id=toggle-open>Open</button>${_el_mark($scope0_id, "c")}<button id=swap-target>Swap</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		g: active,
		h: count,
		i: open,
		j: target,
		k: $count__closures
	});
}, 1);
